import axios from 'axios';
import { useEffect, useState } from 'react'
import './products.css'

function Products() {
    let [products, setProducts] = useState([]);
    useEffect(() => {
        getProducts();
    }, []);
    async function getProducts() {
        try {
            let res = await axios.get('https://dummyjson.com/products')
            setProducts(res.data.products)
        }
        catch (errors) {
            console.log(errors);

        }
    }
    return (
        <>
            <h1>Products Details</h1>
            <table border={1} className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Rating</th>
                        <th>Stock</th>
                        <th>Brand</th>
                        <th>Availability Status</th>
                        <th>Return Policy</th>
                        <th>Images</th>
                        <th>Description</th>
                        

                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((pr, i) =>
                            <tr key={i}>
                                <td>{pr.id}</td>
                                <td>{pr.title}</td>
                                <td>{pr.category}</td>
                                <td>{pr.price}</td>
                                <td>{pr.rating}</td>
                                <td>{pr.stock}</td>
                                <td>{pr.brand}</td>
                                <td>{pr.availabilityStatus}</td>
                                <td>{pr.returnPolicy}</td>
                                <td><img src={pr.images}></img></td>
                                <td>{pr.description}</td>
                            </tr>
                        )
                    }
                </tbody>

            </table>

        </>
    )
}

export default Products