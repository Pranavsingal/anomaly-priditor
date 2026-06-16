const express = require("express");
const router = express.Router();

const db = require("../db");

const { strategies } = require("../utils/anomalyDetector");

router.post("/", async (req, res) => {

    try {

        const {
            amount,
            category,
            transaction_type,
            description,
            payment_method,
            method
        } = req.body;

        console.log("Selected Method:", method);

        const [transactions] = await db
            .promise()
            .query(
                "SELECT amount FROM transactions"
            );

        const detectAnomaly = strategies[method];
        let isAnomaly = false;

        if (detectAnomaly) {
            isAnomaly = detectAnomaly(
                transactions,
                Number(amount)
            );
        } else {
            console.warn(`Anomaly detection method '${method}' not found. Defaulting to false.`);
        }

        console.log("Is Anomaly:", isAnomaly);

        const sql = `
            INSERT INTO transactions
            (amount, category, transaction_type, description, payment_method)
            VALUES (?, ?, ?, ?, ?)
        `;

        await db.promise().query(
            sql,
            [
                amount,
                category,
                transaction_type,
                description,
                payment_method
            ]
        );

        res.status(201).json({
            message: "Transaction added successfully",
            isAnomaly
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
});

module.exports = router;