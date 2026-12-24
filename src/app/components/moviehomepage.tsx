import { HugeiconsIcon } from "@hugeicons/react"
import { FlimSlateIcon } from "@hugeicons/core-free-icons"
import { ScanLineIcon } from "@hugeicons/core-free-icons"
import { ModeToggle } from "@/app/components/theme-toggler"
import { Sofa01Icon } from "@hugeicons/core-free-icons"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { Calendar03Icon } from "@hugeicons/core-free-icons"
export default function Home () {
    return (
        <body className="w-full h-2819 flex justify-center">
            <header className="min-w-360 h-16.25 border pr-20 pb-px pl-20 w-full flex justify-center">
                <div className="w-7xl h-16 flex justify-between items-center">
                    <div className="w-[341.75px] h-9.5 flex items-center justify-start gap-2">
                        <HugeiconsIcon icon={FlimSlateIcon} size={24} className="bg-red-800 text-white flex items-center justify-center p-0.5"/>
                        <h1 className="text-[24px] text-stone-200">Box Office</h1>
                    </div>
                    <div className="flex flex-row items-center gap-4">
                        <p className="text-stone-200 text-[14px]">Now showing</p>
                        <HugeiconsIcon icon={ScanLineIcon} />
                        <ModeToggle/>
                   </div>
                </div>
            </header>
            <main className="w-360 h-[2592.19px] flex justify-self-center ml-40">
                <div className="w-7xl h-124 flex flex-col border">
                    <div className="w-3xl h-124 border flex flex-col gap-10 p-20">
                        <p className="text-stone-100 text-[12px]">— FEATURED SCREENING</p>
                        <h1 className="text-white text-7xl">Movie title</h1>
                        <div></div>
                        <p className="text-[14px] text-zinc-300">Movie details</p>
                        <div className="w-200 h-8 flex flex-row flex-wrap gap-8">
                            <div className="flex gap-2 items-center bg-red-800 rounded-sm p-3">
                                <HugeiconsIcon icon={Sofa01Icon}/>
                                 <button className="text-[14px] text-white">Get tickets</button>
                                <HugeiconsIcon icon={ArrowRight02Icon} />
                           </div>
                           <div className="flex gap-2 items-center rounded-sm border p-3">
                            <HugeiconsIcon icon={Calendar03Icon} />
                            <button className="text-[14px] text-white">Browse lineup</button>
                           </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className=""></footer>
        </body>
    )
}