import Link from "next/link";
import { Suspense } from "react";

export default function Header() {
    return (
        <div className='flex font-bold bg-pink-500 w-full h-20 top-0'>
            <ul className='flex justify-evenly items-center w-1/2'>
                <Suspense fallback={<h1>Header is loading...</h1>}>
                    <li><Link href='/'>Home</Link></li>
                    <li><Link href='../../header/about/page'>About</Link></li>
                    <li><Link href='/header/contact/page'>Contact</Link></li>
                </Suspense>
            </ul>
        </div>
    )
}