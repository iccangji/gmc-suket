import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function DatePicker({ value, onChange }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="flex flex-col gap-3">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        id="date"
                        data-empty={!value}
                        className={cn(
                            "data-[empty=true]:text-muted-foreground w-full justify-between font-normal focus-visible:ring-0 focus-visible:ring-offset-0",
                            open && "ring-2 ring-blue-500"
                        )}
                    >
                        {value ? value.toLocaleDateString('id-ID') : "Pilih tanggal"}
                        <ChevronDownIcon className="h-4 w-4" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={value}
                        captionLayout="dropdown"
                        onSelect={(date) => {
                            setOpen(false);
                            onChange(date);
                        }}
                    />
                </PopoverContent>
            </Popover>
        </div>
    );
}
