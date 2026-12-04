import { PageIntro } from "../components/site";
import { supabase } from "../../lib/supabase";
import ImageGallery from "./image-gallery";

type GalleryImage = {
	id: string;
	storage_path: string;
	alt_text: string;
	caption: string | null;
};

export default async function ImagenPage() {
	const { data: images, error } = await supabase
		.from("imagen_gallery")
		.select("id, storage_path, alt_text, caption")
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
					<ImageGallery
						images={images.map((image: GalleryImage) => ({
							id: image.id,
							src: supabase.storage.from("imagen-gallery").getPublicUrl(image.storage_path).data.publicUrl,
							altText: image.alt_text,
							caption: image.caption,
						}))}
					/>
				) : (
					<p className="image-gallery-empty">Todavía no hay imágenes para mostrar.</p>
				)}
			</div>
		</main>
	);
}
