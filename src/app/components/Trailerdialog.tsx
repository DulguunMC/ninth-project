import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
export const Trailerdialog = ( { trailer }: { trailer: string | undefined }) => {
    return (
            <Dialog>
            <DialogTrigger className="w-30 h-10 border">Watch Trailer</DialogTrigger>
            <DialogContent className="max-w-4xl">
            <DialogHeader>
            <DialogTitle>Movie Trailer</DialogTitle>
            <iframe 
            width="" 
            height="380" 
            src={`https://www.youtube.com/embed/${trailer?.key}`} 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
            ></iframe>
            </DialogHeader>
            </DialogContent>
            </Dialog>
        
    )
}