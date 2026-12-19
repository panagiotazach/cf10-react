interface UserProps {
    id:number;
    name: string;
}

const users: UserProps[] = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Doe'},
    {id: 3, name: 'Jane'},
];

const UserList = () => {
    return (
        <>
            <div className="text-center">
                <p className="font-bold underline underline-offset-4">User List</p>
                <ul>
                    {users.map(( user: UserProps ) => (
                        <li key={user.id}>{user.name}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default UserList;

// Το interface περιγράφει πώς είναι ένας χρήστης, και το users: UserProps[]
// λέει ότι το users είναι array από τέτοια αντικείμενα (οι αγκύλες [] μετά τον τύπο).
// Το .map() περνά από κάθε στοιχείο του array και επιστρέφει ένα <li> για το καθένα. Το αποτέλεσμα είναι τρία <li>
// στη σελίδα. Τα άγκιστρα { } γύρω του χρειάζονται γιατί είναι JavaScript μέσα σε JSX.
// Το key={user.id}: η React το χρειάζεται για να ξεχωρίζει τα στοιχεία της λίστας όταν προστίθενται ή διαγράφονται. Πρέπει να είναι μοναδικό για κάθε στοιχείο, γι' αυτό χρησιμοποιείς το id.
// Αν το ξεχάσεις, θα δεις προειδοποίηση στην κονσόλα του browser.