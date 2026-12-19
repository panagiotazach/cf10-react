import type { ReactNode } from "react";
import Header from "@/components/Header.tsx";
import Footer from "@/components/Footer.tsx";

interface LayoutProps {
    children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <>
            <Header/>
            <div className="container mx-auto min-h-[95vh] pt-24">{children}</div>
            <Footer/>
        </>
    )
}

export default Layout;


// container mx-auto: περιορίζει το πλάτος και κεντράρει το περιεχόμενο.
// min-h-[95vh]: ελάχιστο ύψος ίσο με το 95% του ύψους της οθόνης. Τα αγκύλες [...] σου επιτρέπουν να βάλεις δική σου τιμή, εδώ vh (viewport height). Έτσι το περιεχόμενο πιάνει σχεδόν όλη την οθόνη και το footer πέφτει στον πάτο, ακόμα κι όταν υπάρχει λίγο κείμενο. Είναι δηλαδή η δεύτερη λύση που σου είχα πει, με άλλο τρόπο.
// pt-24: το κενό από πάνω για να μη μπαίνει το περιεχόμενο πίσω από τη σταθερή μπάρα.
//
// Το {children} είναι ό,τι βάζεις ανάμεσα στα <Layout> και </Layout>, ακριβώς όπως δουλεύει και το Card σου.