import Header from "@/components/Header.tsx";
import Footer from "@/components/Footer.tsx";

interface LayoutWithTitleProps {
    children: React.ReactNode
    pageTitle: string;
}

const LayoutWithTitle = ({ children, pageTitle }: LayoutWithTitleProps) => {
    return (
        <>
            <Header/>
            <div className="bg-cf-gray text-white text-center py-2 pt-24">{ pageTitle }</div>
            <main className="container mx-auto min-h-[95vh] pb-24">{children}</main>
            <Footer/>
        </>
    )
}

export default LayoutWithTitle;



// και το bg-cf-gray text-white δίνει γκρι φόντο και λευκό κείμενο.
// Το text-center κεντράρει το κείμενο και το py-2 δίνει μικρό κενό πάνω και κάτω.
// Το pt-24 αντικαθιστά το πάνω κενό του py-2 με μεγάλο (6rem), ώστε ο τίτλος να μπαίνει
// κάτω από τη σταθερή μπάρα, ενώ το γκρι φόντο ξεκινά από το πάνω μέρος της σελίδας,
// πίσω από το Header.
// Περιεχόμενο: το min-h-[95vh] δίνει ελάχιστο ύψος σχεδόν όσο η οθόνη,
// ώστε το footer να πέφτει στον πάτο, και το pb-24 αφήνει κενό από κάτω
// πριν το footer. Δεν χρειάζεται πια pt-24, γιατί το κενό από πάνω το έχει ο τίτλος.