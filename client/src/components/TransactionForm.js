import { useState } from "react";
import axios from "axios";

function TransactionForm() {

    const [formData, setFormData] = useState({
        amount: "",
        category: "",
        transaction_type: "",
        description: "",
        payment_method: "",
        method: "mean"
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:5000/api/transactions",
                formData
            );

            console.log(
                "Backend Response:",
                response.data
            );

            console.log(
                "Type:",
                typeof response.data.isAnomaly
            );

            console.log(
                "Value:",
                response.data.isAnomaly
            );

            if (
                response.data.isAnomaly === true ||
                response.data.isAnomaly === "true"
            ) {

                alert(
                    "⚠ Suspicious Transaction Detected"
                );

            } else {

                alert(response.data.message);
            }

            setFormData({
                amount: "",
                category: "",
                transaction_type: "",
                description: "",
                payment_method: "",
                method: "mean"
            });

        } catch (error) {

            console.log(error);

            alert("Error adding transaction");
        }
    };

    return (

        <div style={{ padding: "20px" }}>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="transaction_type"
                    placeholder="Expense or Income"
                    value={formData.transaction_type}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="payment_method"
                    placeholder="Payment Method"
                    value={formData.payment_method}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <select
                    name="method"
                    value={formData.method}
                    onChange={handleChange}
                >

                    <option value="mean">
                        Mean
                    </option>

                    <option value="median">
                        Median
                    </option>

                    <option value="mode">
                        Mode
                    </option>

                    <option value="variance">
                        Variance
                    </option>

                    <option value="zscore">
                        Z-Score
                    </option>

                </select>

                <br /><br />

                <button type="submit">
                    Add Transaction
                </button>

            </form>

        </div>
    );
}

export default TransactionForm;