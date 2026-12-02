import { PageIntro } from "../components/site";
import { supabase } from "../../lib/supabase";

type GalleryImage = {
	id: string;
	storage_path: string;
	alt_text: string;
};

export default async function ImagenPage() {
	const { data: images, error } = await supabase
		.from("imagen_gallery")
		.select("id, storage_path, alt_text")
		.eq("is_published", true)
		.order("sort_order", { ascending: true })
		.order("created_at", { ascending: false });

	if (error) {
		console.error("Imagen gallery loading error:", error);
	}

	return (
		<main className="page">
			<div className="inner">
				<PageIntro
					label="Galería"
					title="Imagen"
					description="Un espacio para reunir imágenes de Danza Lab."
				/>
				{error ? (
					<p className="image-gallery-error" role="alert">
						No se pudo cargar la galería. Intenta de nuevo más tarde.
					</p>
				) : images?.length ? (
					<ul className="image-gallery-grid" aria-label="Galería de imágenes">
						{images.map((image: GalleryImage) => {
							const src = supabase.storage
								.from("imagen-gallery")
								.getPublicUrl(image.storage_path).data.publicUrl;

							return (
								<li key={image.id}>
									{/* eslint-disable-next-line @next/next/no-img-element -- Uses the remote image's intrinsic proportions. */}
									<img
										className="image-gallery-image"
										src={src}
										alt={image.alt_text}
										loading="lazy"
										suppressHydrationWarning
										decoding="async"
									/>
								</li>
							);
						})}
					</ul>
				) : (
					<p className="image-gallery-empty">Todavía no hay imágenes para mostrar.</p>
				)}
			</div>
		</main>
	);
}
