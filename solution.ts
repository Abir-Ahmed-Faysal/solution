type IInput = string | number | boolean
type IOutput = string | number | boolean


function formatValue<T extends IInput>(value: T): IOutput {
    if (typeof value === "string") {
        return value.toUpperCase()
    } else if (typeof value === "number") {
        return value * 10
    } else {
        return !value
    }
}




type IInput = string | any[];
function getLength(value: IInput): number {
    if (typeof value === "string") {
        return value.length;
    }

    else if (Array.isArray(value)) {
        return value.length;
    } else {
        return 0
    }
}


class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

const person1 = new Person("John Doe", 12);






type Item = {
    title: string;
    rating: number;
};


function filterByRating(items: Item[]): Item[] {
    return items
        .filter(item => item.rating >= 0 && item.rating <= 5)
        .filter(item => item.rating >= 4);
}


const books = [
    { title: 'Book A', rating: 4.5 },
    { title: 'Book B', rating: 3.2 },
    { title: 'Book C', rating: 5.0 },
    { title: 'Book D', rating: 6.0 },
    { title: 'Book E', rating: -1 },
];




interface IUser {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function filterActiveUsers(users: IUser[]): IUser[] {
    return users.filter(user => user.isActive === true);
}

const users = [
    { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
    { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
    { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];




interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
};

const isYesOrNO = (value: boolean): "Yes" | "No" => {
    return value ? "Yes" : "No";
}

const printBookDetails = (value: Book): void => {
    const status = isYesOrNO(value.isAvailable);
    console.log(`Title: ${value.title}, Author: ${value.author}, Published: ${value.publishedYear}, Available: ${status}`);
}

const myBook: Book = {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    publishedYear: 1925,
    isAvailable: true,
};

printBookDetails(myBook);






function getUniqueValues<T extends string | number>(a: T[], b: T[]): T[] {
    const result: T[] = [];

    function isExist(value: T): boolean {
        for (let i = 0; i < result.length; i++) {
            if (result[i] === value) return true;
        }
        return false;
    }

    function insert(value: T): void {
        result[result.length] = value;
    }

    for (let i = 0; i < a.length; i++) {
        const val = a[i];
        if (val !== undefined && !isExist(val)) {
            insert(val);
        }
    }

    for (let i = 0; i < b.length; i++) {
        const val = b[i];
        if (val !== undefined && !isExist(val)) {
            insert(val);
        }
    }

    return result;
}





interface IThing {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

type IOutput = number;

const calculateTotalPrice = (arr: IThing[]): IOutput => {
    if (arr.length === 0) return 0;

    return arr.reduce((total, item) => {
        const basePrice = item.price * item.quantity;

        if (item.discount !== undefined) {
            const discountAmount = basePrice * (item.discount / 100);
            return total + (basePrice - discountAmount);
        }
        return total + basePrice;
    }, 0);
};
