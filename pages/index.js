import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div>
      <h1>CSP Test Page</h1>

      {/* Inline script violation */}
      <script
        dangerouslySetInnerHTML={{
          __html: `console.log("Inline script violation test");`
        }}
      ></script>

      {/* Blocked external script */}
      <script src="https://example.com/blocked.js"></script>
    </div>
  );
}

