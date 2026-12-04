"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";

type GalleryImage = {
	id: string;
	src: string;
	altText: string;
	caption: string | null;
};

export default function ImageGallery({ images }: { images: GalleryImage[] }) {
	const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (selectedImage && dialog && !dialog.open) {
			dialog.showModal();
		}
	}, [selectedImage]);

	function closeDialog() {
		if (dialogRef.current?.open) {
			dialogRef.current.close();
		}
		setSelectedImage(null);
	}

	function handleDialogClick(event: ReactMouseEvent<HTMLDialogElement>) {
		if (event.target === event.currentTarget) {
			closeDialog();
		}
	}

	return (
		<>
			<ul className="image-gallery-grid" aria-label="Galería de imágenes">
				{images.map((image) => (
					<li key={image.id}>
						<button
							className="image-gallery-trigger"
							type="button"
							aria-label={`Ampliar imagen: ${image.altText}`}
							aria-haspopup="dialog"
							onClick={() => setSelectedImage(image)}
						>
							{/* eslint-disable-next-line @next/next/no-img-element -- Uses the remote image's intrinsic proportions. */}
							<img
								className="image-gallery-image"
								src={image.src}
								alt={image.altText}
								loading="lazy"
								decoding="async"
							/>
						</button>
					</li>
				))}
			</ul>
			<dialog
				className="image-gallery-dialog"
				aria-label="Vista ampliada de la imagen"
				ref={dialogRef}
				onClick={handleDialogClick}
				onClose={() => setSelectedImage(null)}
			>
				{selectedImage && (
					<div className="image-gallery-dialog__content">
						<div className="image-gallery-dialog__frame">
							{/* eslint-disable-next-line @next/next/no-img-element -- Uses the remote image's intrinsic proportions. */}
							<img
								className="image-gallery-dialog__image"
								src={selectedImage.src}
								alt={selectedImage.altText}
							/>
							<button
								className="image-gallery-dialog__close"
								type="button"
								aria-label="Cerrar imagen ampliada"
								onClick={closeDialog}
							>
								<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
									<path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
								</svg>
							</button>
						</div>
						<p className="image-gallery-dialog__caption">
							{selectedImage.caption?.trim() || selectedImage.altText}
						</p>
					</div>
				)}
			</dialog>
		</>
	);
}
