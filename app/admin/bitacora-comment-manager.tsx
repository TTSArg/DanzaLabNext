"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type CommentStatus = "pending" | "approved" | "rejected";
type CommentFilter = CommentStatus;

type BitacoraComment = {
	id: string;
	slug: string;
	name: string;
	body: string;
	created_at: string;
	status: CommentStatus;
};

const filters: Array<{ value: CommentFilter; label: string }> = [
	{ value: "pending", label: "Pendientes" },
	{ value: "approved", label: "Publicados" },
	{ value: "rejected", label: "Rechazados" },
];

export default function BitacoraCommentManager() {
	const [comments, setComments] = useState<BitacoraComment[]>([]);
	const [filter, setFilter] = useState<CommentFilter>("pending");
	const [isLoading, setIsLoading] = useState(true);
	const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
	const [message, setMessage] = useState("");

	const loadComments = useCallback(async () => {
		setIsLoading(true);
		const { data, error } = await supabase
			.from("bitacora_comments")
			.select("id, slug, name, body, created_at, status")
			.order("created_at", { ascending: false });

		if (error) {
			console.error("Bitacora admin comment loading error:", error);
			setMessage("No se pudieron cargar los comentarios.");
		} else {
			setComments(data ?? []);
			setMessage("");
		}
		setIsLoading(false);
	}, []);

	useEffect(() => {
		void Promise.resolve().then(loadComments);
	}, [loadComments]);

	async function updateCommentStatus(comment: BitacoraComment, status: CommentStatus) {
		setActiveCommentId(comment.id);
		setMessage("");
		const { data, error } = await supabase
			.from("bitacora_comments")
			.update({ status })
			.eq("id", comment.id)
			.select("id")
			.maybeSingle();

		if (error) {
			console.error("Bitacora comment moderation error:", error);
			setMessage("No se pudo actualizar el comentario. Intenta de nuevo.");
		} else if (!data) {
			setMessage("El comentario ya no está disponible para moderar.");
			await loadComments();
		} else {
			setComments((current) =>
				current.map((item) => (item.id === comment.id ? { ...item, status } : item)),
			);
		}
		setActiveCommentId(null);
	}

	const filteredComments = comments.filter((comment) => comment.status === filter);

	return (
		<section className="bitacora-comment-manager" aria-labelledby="bitacora-comments-admin-heading">
			<div className="bitacora-comment-manager__header">
				<div>
					<h3 id="bitacora-comments-admin-heading">Comentarios</h3>
					<p className="hint">Revisa los comentarios antes de que aparezcan en Bitácora.</p>
				</div>
				<button className="btn-outline" type="button" onClick={() => void loadComments()} disabled={isLoading}>
					Actualizar
				</button>
			</div>

			<div className="bitacora-comment-manager__filters" aria-label="Filtrar comentarios">
				{filters.map(({ value, label }) => (
					<button
						className={`mini-btn mini-btn--preview${filter === value ? " is-selected" : ""}`}
						type="button"
						key={value}
						aria-pressed={filter === value}
						onClick={() => setFilter(value)}
					>
						{label} ({comments.filter((comment) => comment.status === value).length})
					</button>
				))}
			</div>

			{message && <p className="bitacora-admin-manager__message" role="status">{message}</p>}
			{isLoading ? (
				<p className="hint">Cargando comentarios...</p>
			) : filteredComments.length === 0 ? (
				<p className="hint">No hay comentarios en esta categoría.</p>
			) : (
				<div className="bitacora-comment-list">
					{filteredComments.map((comment) => (
						<article className="bitacora-comment-review" key={comment.id}>
							<div className="bitacora-comment-review__meta">
								<strong>{comment.name}</strong>
								<time dateTime={comment.created_at}>
									{new Intl.DateTimeFormat("es-AR", {
										dateStyle: "medium",
										timeStyle: "short",
									}).format(new Date(comment.created_at))}
								</time>
							</div>
							<p className="bitacora-comment-review__entry">
								Entrada: <span>{comment.slug}</span>
							</p>
							<p className="bitacora-comment-review__body">{comment.body}</p>
							<div className="bitacora-comment-review__actions">
								{comment.status !== "approved" && (
									<button
										className="mini-btn mini-btn--approve"
										type="button"
										disabled={activeCommentId !== null}
										onClick={() => void updateCommentStatus(comment, "approved")}
									>
										{activeCommentId === comment.id ? "Guardando..." : "Aprobar y publicar"}
									</button>
								)}
								{comment.status !== "rejected" && (
									<button
										className="mini-btn mini-btn--reject"
										type="button"
										disabled={activeCommentId !== null}
										onClick={() => void updateCommentStatus(comment, "rejected")}
									>
										{activeCommentId === comment.id
											? "Guardando..."
											: comment.status === "approved"
												? "Ocultar"
												: "Rechazar"}
									</button>
								)}
							</div>
						</article>
					))}
				</div>
			)}
		</section>
	);
}
