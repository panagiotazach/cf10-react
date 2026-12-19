const Footer = () => {
    const currentYear = new Date().getFullYear()
    return (
        <>
            <footer className="bg-cf-dark-gray text-white">
              <div className="container mx-auto py-8 text-center">
                &copy; {currentYear} Coding Factory. All rights reserved.
              </div>
            </footer>
        </>
    )
}

export default Footer


// const currentYear = new Date().getFullYear(): παίρνει το τρέχον έτος από τον υπολογιστή. Το {currentYear} μέσα στο JSX το εμφανίζει, οπότε το "2026" θα αλλάζει μόνο του κάθε χρόνο.
// &copy;: ο τρόπος να γράψεις το σύμβολο © στο JSX.
// bg-cf-dark-gray text-white: σκούρο γκρι φόντο (άλλο δικό σας χρώμα από το index.css) και λευκό κείμενο.
// container mx-auto py-8 text-center: κεντραρισμένο περιτύλιγμα, κενό py-8 (2rem) πάνω και κάτω, και κείμενο στο κέντρο.