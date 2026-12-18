import Link from "next/link"
import Avatar from "./ui/Avatar"

const Me = () => {
    return (
        <div className="bg-muted mb-4 mx-2 p-6 rounded-lg shadow-lg flex lg:flex-row flex-col justify-around">
            <div className="lg:w-2/4 pb-4">
            <h1 className="text-xl">About ME</h1>
            <h3>I&apos;m a Fullstack Developer, polyglot, and Writer.</h3>
            <p>I am a self taught person, i like to teach myself something that i dont understand.
                <span> I publish my writing on <Link href="/blog" className="border-b hover:bg-accent">this Blog</Link></span>
            </p>
            </div>
            <Avatar src="/beta.jpg" alt="Picture of the author" size="xl"/>
        </div>
    )
}

export default Me