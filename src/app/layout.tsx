import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
	title: "Aleric Cusher | AI Engineer",
	description: "AI Engineer specializing in building production-ready LLM features. Expert in prompt engineering, model selection, and full-stack development.",
	authors: [{ name: "Aleric Cusher" }],
	keywords: ["AI Engineer", "LLM", "Machine Learning", "Prompt Engineering", "Full Stack Developer", "Databricks", "Python", "React"],
	manifest: "/manifest.json",
	openGraph: {
		type: "website",
		url: "https://alericcusher.pages.dev/",
		title: "Aleric Cusher | AI Engineer",
		description: "AI Engineer specializing in building production-ready LLM features. Expert in prompt engineering, model selection, and full-stack development.",
	},
	twitter: {
		card: "summary_large_image",
		title: "Aleric Cusher | AI Engineer",
		description: "AI Engineer specializing in building production-ready LLM features. Expert in prompt engineering, model selection, and full-stack development.",
	},
};

export const viewport: Viewport = {
	themeColor: "#0f172a",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml"></link>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
			</head>
			<body className="antialiased">
				<Navbar />
				<main className="pt-16">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
