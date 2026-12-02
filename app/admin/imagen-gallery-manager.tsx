"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { supabase } from "@/lib/supabase";

const MEDIA_BUCKET = "imagen-gallery";
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

type GalleryImage = {
	id: string;
	storage_path: string;
	alt_text: string;
	caption: string;
	created_at: string;
};

function safeFileName(fileName: string) {
	return fileName
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-zA-Z0-9._-]+/g, "-")
		.slice(0, 100);
}

export default function ImagenGalleryManager() {
	const [images, setImages] = useState<GalleryImage[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState("");
	const [file, setFile] = useState<File | null>(null);
	const [altText, setAltText] = useState("");
	const [caption, setCaption] = useState("");
	const [formError, setFormError] = useState("");
	const [message, setMessage] = useState("");
	const [isUploading, setIsUploading] = useState(false);
	const formRef = useRef<HTMLFormElement>(null);

	const loadImages = useCallback(async () => {
		setIsLoading(true);
		const { data, error } = await supabase
			.from("imagen_gallery")
			.select("id, storage_path, alt_text, caption, created_at")
			.order("sort_order", { ascending: true })
			.order("created_at", { ascending: false });

		if (error) {
			console.error("Imagen gallery admin loading error:", error);
			setLoadError("No se pudieron cargar las imágenes. Verifica los permisos de la galería.");
		} else {
			setImages(data ?? []);
			setLoadError("");
		}
		setIsLoading(false);
	}, []);

	useEffect(() => {
		void Promise.resolve().then(loadImages);
	}, [loadImages]);

	function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
		const selectedFile = event.target.files?.[0] ?? null;
		setFormError("");
		setMessage("");

		if (selectedFile && !ALLOWED_IMAGE_TYPES.has(selectedFile.type)) {
			setFile(null);
			setAltText("");
			event.target.value = "";
			setFormError("Formato no compatible. Elige una imagen JPG, PNG o WebP.");
			return;
		}

		setFile(selectedFile);
		if (selectedFile) {
			const nameWithoutExtension = selectedFile.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
			setAltText(nameWithoutExtension);
		}
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setFormError("");
		setMessage("");

		const cleanAltText = altText.trim();
		const cleanCaption = caption.trim();
		if (!file) {
			setFormError("Selecciona una imagen para subir.");
			return;
		}
		if (!cleanAltText || cleanAltText.length > 250) {
			setFormError("Escribe una descripción breve para la imagen (hasta 250 caracteres).");
			return;
		}

		setIsUploading(true);
		let uploadedPath = "";

		try {
			const storagePath = `${crypto.randomUUID()}-${safeFileName(file.name)}`;
			const { data, error: uploadError } = await supabase.storage
				.from(MEDIA_BUCKET)
				.upload(storagePath, file, {
					cacheControl: "31536000",
					contentType: file.type,
				});
			if (uploadError) {
				throw new Error(`No se pudo subir la imagen: ${uploadError.message}`);
			}
			uploadedPath = data.path;

			const { error: insertError } = await supabase.from("imagen_gallery").insert({
				storage_path: data.path,
				alt_text: cleanAltText,
				caption: cleanCaption,
				is_published: true,
			});
			if (insertError) {
				throw new Error(`No se pudo guardar la imagen en la galería: ${insertError.message}`);
			}

			setFile(null);
			setAltText("");
			setCaption("");
			formRef.current?.reset();
			setMessage("Imagen subida y publicada en la galería.");
			await loadImages();
		} catch (error) {
			console.error("Imagen gallery upload error:", error);
			const { error: cleanupError } = uploadedPath
				? await supabase.storage.from(MEDIA_BUCKET).remove([uploadedPath])
				: { error: null };
			if (cleanupError) {
				console.error("Imagen gallery file cleanup error:", cleanupError);
			}
			const details = error instanceof Error ? error.message : "Error desconocido";
			setFormError(
				cleanupError
					? `${details} No se pudo limpiar el archivo subido.`
					: details,
			);
		} finally {
			setIsUploading(false);
		}
	}

	return (
		<section className="imagen-gallery-admin-manager" aria-labelledby="imagen-gallery-admin-heading">
			<div className="imagen-gallery-admin-manager__header">
				<div>
					<h2 id="imagen-gallery-admin-heading">Galería de imágenes</h2>
					<p className="hint">Sube una imagen y se publicará directamente en la página Imagen.</p>
				</div>
				<a className="btn-outline" href="/imagen">Ver galería</a>
			</div>

			<form className="imagen-gallery-admin-form" ref={formRef} onSubmit={handleSubmit}>
				<label className="imagen-gallery-admin-form__field">
					Imagen
					<input
						type="file"
						accept="image/jpeg,image/png,image/webp"
						onChange={handleFileChange}
						required
					/>
				</label>
				<label className="imagen-gallery-admin-form__field">
					Texto alternativo
					<input
						type="text"
						value={altText}
						onChange={(event) => setAltText(event.target.value)}
						maxLength={250}
						placeholder="Describe brevemente lo que se ve"
						required
					/>
				</label>
				<label className="imagen-gallery-admin-form__field imagen-gallery-admin-form__field--wide">
					Epígrafe (opcional)
					<textarea
						value={caption}
						onChange={(event) => setCaption(event.target.value)}
						rows={2}
						placeholder="Texto que aparecerá debajo de la imagen"
					/>
				</label>
				{formError && <p className="admin-error imagen-gallery-admin-form__feedback" role="alert">{formError}</p>}
				{message && <p className="imagen-gallery-admin-manager__message" role="status">{message}</p>}
				<div className="imagen-gallery-admin-form__actions">
					<button className="btn" type="submit" disabled={isUploading || !file}>
						{isUploading ? "Subiendo..." : "Subir y publicar"}
					</button>
				</div>
			</form>

			<div className="imagen-gallery-admin-manager__list">
				<h3>Imágenes publicadas</h3>
				{loadError ? (
					<p className="admin-error" role="alert">{loadError}</p>
				) : isLoading ? (
					<p className="hint">Cargando imágenes...</p>
				) : images.length === 0 ? (
					<p className="hint">Todavía no hay imágenes. Las que subas aquí aparecerán en la galería pública.</p>
				) : (
					<ul className="imagen-gallery-admin-list">
						{images.map((image) => {
							const src = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(image.storage_path).data.publicUrl;

							return (
								<li key={image.id} className="imagen-gallery-admin-item">
									<div className="imagen-gallery-admin-item__image">
										<Image src={src} alt={image.alt_text} fill unoptimized sizes="(max-width: 620px) 100vw, 260px" />
									</div>
									<div className="imagen-gallery-admin-item__details">
										<strong>{image.alt_text}</strong>
										{image.caption && <p>{image.caption}</p>}
									</div>
								</li>
							);
						})}
					</ul>
				)}
			</div>
		</section>
	);
}
