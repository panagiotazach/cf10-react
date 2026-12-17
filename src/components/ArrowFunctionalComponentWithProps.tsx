interface Props {
    title?: string;   // ? <- optional
}

const ArrowFunctionalComponentWithProps = ({title}: Props) => {
    return <h1 className="text-center text-xl font-bold mt-12">-{ title }-</h1>
}

export default ArrowFunctionalComponentWithProps;

// Είναι ένα React component με props και TypeScript:
// Το interface Props λέει ποια props δέχεται το component: ένα title που πρέπει να είναι κείμενο (string).
// Είναι arrow function. Το ({ title }: Props) παίρνει τα props και κάνει destructuring, δηλαδή βγάζει
// κατευθείαν το title από το αντικείμενο. Το : Props λέει στην TypeScript τι τύπο έχουν. Μετά επιστρέφει
// ένα <h1> που δείχνει το title.
// Τα classes του Tailwind: text-center (κέντρο), text-2xl (μέγεθος), font-bold (έντονο), mt-12 (κενό από πάνω).