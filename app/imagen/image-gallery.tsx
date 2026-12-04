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
	const animationRef = useRef<Animation | null>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (selectedImage && dialog && !dialog.open) {
			animationRef.current?.cancel();
			dialog.showModal();
			const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			animationRef.current = dialog.animate(
				prefersReducedMotion
					? [{ opacity: 0 }, { opacity: 1 }]
					: [
							{ opacity: 0, transform: "translate(-50%, -47%) scale(.97)" },
							{ opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
						],
				{
					duration: prefersReducedMotion ? 120 : 320,
					easing: prefersReducedMotion ? "ease-out" : "cubic-bezier(.16, 1, .3, 1)",
					fill: "both",
				},
			);
		}
	}, [selectedImage]);

	function closeDialog() {
		if (dialogRef.current?.open) {
			dialogRef.current.close();
		}
		animationRef.current?.cancel();
		animationRef.current = null;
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
				onClose={() => {
					animationRef.current?.cancel();
					animationRef.current = null;
					setSelectedImage(null);
				}}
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
