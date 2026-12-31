"use client"

import { useState } from "react"
import { COLUMNS, ROWS } from "@/lib/booking"

export function Booking() {
    const [picked, setPicked] = useState<string[]>([]);

    function toggle(seat: string) {
        if (picked.includes(seat)) {
            setPicked(picked.filter((s) => s !== seat));
        } else {
            setPicked([...picked, seat]);
        }
    }

    return (
        <div className="mx-auto grid w-fit grid-cols-8 gap-2 py-10">
            {ROWS.flatMap((row) => 
            COLUMNS.map((column) => {
                const seat = `${row}${column}`;
                const isPicked = picked.includes(seat);
                return (
                    <button
                    key={seat}
                    type="button"
                    aria-pressed={isPicked}
                    onClick={() => toggle(seat)}
                    className={`size-9 rounded-md border border-foreground/20 text-xs ${isPicked ? "bg-red-700 text-white" : "hover:bg-foreground/10"}`}
                    >
                    {seat}
                    </button>
                )
            }))}
        </div>
    )
}