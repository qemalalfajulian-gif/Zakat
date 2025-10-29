import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, ArrowLeft } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
       <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Building2 className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-xl font-bold text-foreground">
            SIMZAKAT
          </h1>
        </div>
         <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Beranda
          </Link>
        </nav>
      </header>
       <main className="flex-1">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
          <div className="mx-auto max-w-3xl">
             <div className="mb-8">
               <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                  <ArrowLeft className="h-4 w-4" />
                  Kembali ke Beranda
               </Link>
             </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Tentang SIMZAKAT Digital</h1>
              <p className="text-lg text-muted-foreground">
                SIMZAKAT Digital adalah sebuah platform inovatif yang dirancang untuk merevolusi cara pengelolaan dan penyaluran dana zakat, infaq, dan sedekah (ZIS). Kami hadir untuk menjembatani antara kedermawanan para muzakki (pemberi zakat) dengan kebutuhan para mustahik (penerima zakat) secara transparan, akuntabel, dan efisien.
              </p>
              <h2 className="text-2xl font-bold font-headline">Visi Kami</h2>
              <p className="text-muted-foreground">
                Menjadi platform pengelolaan zakat digital terdepan yang amanah, profesional, dan memberikan dampak maksimal bagi pemberdayaan umat.
              </p>
              <h2 className="text-2xl font-bold font-headline">Misi Kami</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Menyediakan sistem yang mudah digunakan bagi muzakki untuk menunaikan kewajiban zakatnya.</li>
                <li>Melakukan verifikasi dan pendataan mustahik secara cermat untuk memastikan bantuan tepat sasaran.</li>
                <li>Menjamin transparansi penuh dalam setiap alur transaksi, mulai dari penerimaan hingga penyaluran.</li>
                <li>Mengimplementasikan program-program pemberdayaan yang efektif untuk meningkatkan kesejahteraan mustahik.</li>
                <li>Memanfaatkan teknologi terkini untuk mengoptimalkan efisiensi operasional dan pelaporan.</li>
              </ul>
              <p className="text-lg text-muted-foreground pt-4">
                Dengan semangat gotong royong dan pemanfaatan teknologi, kami percaya bahwa potensi zakat dapat dimaksimalkan untuk membangun masyarakat yang lebih adil dan sejahtera. Mari bergabung bersama kami untuk menyebarkan lebih banyak kebaikan.
              </p>
            </div>
          </div>
        </div>
      </main>
       <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 SIMZAKAT Digital. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Syarat & Ketentuan
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Kebijakan Privasi
          </Link>
        </nav>
      </footer>
    </div>
  )
}
