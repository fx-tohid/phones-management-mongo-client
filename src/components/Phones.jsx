import React, { use, useState } from 'react';
import { Link, NavLink } from 'react-router';

const Phones = ({ phonesPromise }) => {

    const initialPhones = use(phonesPromise)
    const [phones, setPhones] = useState(initialPhones)

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;


        const newPhone = {
            name,
            price
        }

        console.log(newPhone);

        fetch('http://localhost:1010/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newPhone)
        })
            .then(res => res.json())
            .then(data => {
                console.log('data after adding to db', data)
                if (data.insertedId) {
                    newPhone.id = data.insertedId;
                    const newPhones = [...phones, newPhone];
                    setPhones(newPhones);
                    alert("Phone added successfully");
                }
            })
    }

    const handleRemovePhone = (id) => {
        console.log('Yo guys', id)
        fetch(`http://localhost:1010/users/${id}`, {
            method: "DELETE",
        })
            .then(res => res.json())
            .then(data => {
                if (data.deletedCount) {
                    console.log('data after delete', data);
                    const remainingDatas = phones.filter(phone => phone._id !== id)
                    setPhones(remainingDatas);
                }
            })
    }

    // console.log(phones)

    return (
        <div>
            this is phones

            <div>
                <form onSubmit={handleFormSubmit}>
                    <input type="text" name="name" id="" placeholder='Your phones name' />
                    <br />
                    <input type="text" name="price" id="" placeholder='What is the price of your phone?' />
                    <br />
                    <input type="submit" value="Submit" />
                </form>
            </div>
            <div>
                <div style={{
                    border: '1px solid green'
                }}>
                    {
                        phones.map(phone => <div key={phone._id}>
                            <h3>{phone.name}</h3>
                            <p>{phone.price}</p>
                            <Link to={`/users/${phone._id}`}>View Details</Link>
                            <button onClick={() => handleRemovePhone(phone._id)}>X</button>
                        </div>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Phones;