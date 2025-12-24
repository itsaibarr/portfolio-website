import Link from "next/link";

export default function Hero() {
    return(
        <div className="max-w-[950px] mt-[160px]">
            <h1>I build AI-driven products at the intersection of engineering and entrepreneurship.</h1>
            <h4>Full-stack developer focused on automation, applied AI, and real-world systems — from startups to social initiatives.</h4>
            <ul className="mt-4 space-y-2 dotted-list flex gap-13">
                <li><Link href="#" className="button-main">Get in Touch</Link></li>
                <li><Link href="#" className="button-main">View Projects</Link></li>
            </ul>
        </div>
    );
}
