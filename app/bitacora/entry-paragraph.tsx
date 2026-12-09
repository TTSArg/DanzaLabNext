import Link from "next/link";

export default function BitacoraParagraph({
	text,
	className,
}: {
	text: string;
	className?: string;
}) {
	return (
		<p className={className}>
			{text.split(/(\[[^\]]+\]\(\/bitacora\/[a-z0-9]+(?:-[a-z0-9]+)*\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
				const linkMatch = part.match(/^\[([^\]]+)\]\((\/bitacora\/[a-z0-9]+(?:-[a-z0-9]+)*)\)$/);
				if (linkMatch) {
					return <Link href={linkMatch[2]} key={index}>{linkMatch[1]}</Link>;
				}
				if (part.startsWith("**") && part.endsWith("**")) {
					return <strong key={index}>{part.slice(2, -2)}</strong>;
				}
				if (part.startsWith("*") && part.endsWith("*")) {
					return <em key={index}>{part.slice(1, -1)}</em>;
				}
				return part;
			})}
		</p>
	);
}
