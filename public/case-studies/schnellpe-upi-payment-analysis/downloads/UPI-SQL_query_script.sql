SELECT * FROM transactions;
SELECT * FROM merchants;
SELECT * FROM banks;
SELECT * FROM customers;
SELECT * FROM payment_attempts;

USE upi_case_study;

UPDATE transactions
SET merchant_id = NULL
WHERE TRIM(merchant_id) = '';

-- Q1 Show any 10 sample payment transactions. Display transaction_id, customer_id, initiated_at and amount_inr.
SELECT transaction_id, customer_id, initiated_at, amount_inr
FROM transactions
LIMIT 10;

-- Q2 Show the transaction ID, payment type, amount and final status for every transaction.
SELECT transaction_id, payment_type, amount_inr, final_status
FROM transactions;

-- Q3 Show transactions whose final_status is SUCCESS. Display transaction ID, amount and payment type.
SELECT transaction_id, amount_inr, payment_type
FROM transactions
WHERE final_status = 'SUCCESS';

-- Q4 Find transactions with an amount of at least ₹1,000. Show transaction ID, amount and status.
SELECT transaction_id, amount_inr, final_status
FROM transactions 
WHERE amount_inr >= 1000;

-- Q5 Find merchants whose merchant_category contains the word Food. Show merchant ID, merchant name and category.
SELECT merchant_id, merchant_name, merchant_category
FROM merchants
WHERE merchant_category LIKE '%food%';

-- Q6 List each different payment_type recorded in the transactions table, without duplicates.
SELECT DISTINCT payment_type
FROM transactions;

-- Q7 Find the 10 highest-value transactions. Show transaction ID and amount, with the largest amount first.
SELECT transaction_id, amount_inr
FROM transactions
ORDER BY amount_inr DESC
LIMIT 10;

-- Q8 How many logical payment transactions are recorded in the transactions table?
SELECT COUNT(*) AS total_logical_transactions
FROM transactions;

-- Q9 Calculate the total amount of successful, non-reversed transactions.
SELECT SUM(amount_inr) AS total_successful_amount_inr
FROM transactions 
WHERE final_status = 'SUCCESS';

-- Q10 Find the average amount of successful transactions.
SELECT AVG(amount_inr) AS average_amount_inr
FROM transactions
WHERE final_status = 'SUCCESS';

-- Q11 Find the smallest and largest transaction amounts in the dataset.
SELECT
	MIN(amount_inr) AS smallest_transaction,
    MAX(amount_inr) AS largest_transaction
FROM transactions;

-- Q12 Count how many transactions fall into each final_status category.
SELECT final_status, COUNT(*) AS transaction_count
FROM transactions
GROUP BY final_status
ORDER BY transaction_count DESC;

-- Q13 For each payment_type, calculate the number of transactions and their total initiated amount.
SELECT payment_type, COUNT(*) AS no_of_transactions, SUM(amount_inr) AS total_initaited_amount
FROM transactions
GROUP BY payment_type;

-- Q14 Show each bank's name and the number of transactions associated with it.
SELECT banks.bank_name, COUNT(transactions.transaction_id) AS no_of_transactions
FROM banks
JOIN transactions ON banks.bank_id = transactions.bank_id
GROUP BY banks.bank_id
ORDER BY no_of_transactions DESC;

-- Q15 Calculate the number of transactions for each customer_segment, such as New, Frequent or High Value.
SELECT customer_segment, COUNT(transaction_id) AS no_of_transactions
FROM customers
JOIN transactions ON customers.customer_id = transactions.customer_id
GROUP BY customer_segment;

-- Q16 Create an amount_band for every transaction: Small when amount is below ₹500, Medium when it is ₹500 to below ₹2,000, and Large when it is ₹2,000 or more. Show 20 rows.
SELECT transaction_id, amount_inr,
	CASE 
		WHEN amount_inr < 500 THEN 'Small'
        WHEN amount_inr < 2000 THEN 'Medium'
        ELSE 'Large'
	END AS amount_band
FROM transactions
LIMIT 20;

-- Q17 Group transaction statuses into three labels: Completed for SUCCESS, Reversed for REVERSED, and Needs attention for FAILED or PENDING. Count records in each label.
SELECT status_section, COUNT(*) AS no_of_records
FROM (SELECT 
		CASE 
			WHEN final_status = 'SUCCESS' THEN 'Completed'
			WHEN final_status = 'REVERSED' THEN 'Reversed'
			ELSE 'Needs Attention'
		END AS status_section
	FROM transactions) AS status_labels
GROUP BY status_section;

-- Q18 Add a column called value_flag. Label each transaction High value when amount_inr is ₹2,000 or more, otherwise Standard. Show 20 rows.
SELECT transaction_id, amount_inr, IF(amount_inr >= 2000, 'High Value', 'Standard') AS value_flag
FROM transactions
LIMIT 20;

-- Q19 Count how many transactions have is_reversal = 1 and how many have is_reversal = 0. Display the labels Reversed and Not reversed.
SELECT IF(is_reversal = 1, 'Reversed', 'Not Reversed') as reversal_value, COUNT(*) AS no_of_transactions
FROM transactions
GROUP BY reversal_value;

-- Q20 Find successful transactions whose amount is greater than the average amount of all successful transactions.
SELECT transaction_id, amount_inr
FROM transactions
WHERE final_status = 'SUCCESS' AND amount_inr >
(SELECT AVG(amount_inr) FROM transactions WHERE final_status = 'SUCCESS');

-- Q21 Find customers whose number of transactions is greater than the average number of transactions per customer.
SELECT customer_id, COUNT(*) AS no_of_transactions
FROM transactions
GROUP BY customer_id
HAVING COUNT(*) > (SELECT AVG(customer_transaction_count)
	FROM (SELECT COUNT(*) AS customer_transaction_count 
		FROM transactions GROUP BY customer_id) AS customer_counts)
	ORDER BY no_of_transactions DESC;

-- Q22 Create a monthly summary showing month, number of transactions and total transaction value.
WITH monthly_summary AS 
	(SELECT DATE_FORMAT(initiated_at, '%Y-%m') AS transaction_month,
        COUNT(*) AS no_of_transactions,
        SUM(amount_inr) AS total_transaction_value
    FROM transactions
    GROUP BY DATE_FORMAT(initiated_at, '%Y-%m'))
SELECT transaction_month, no_of_transactions, total_transaction_value
FROM monthly_summary;

-- Q23 Create a bank summary with total transactions, successful transactions and transaction success rate (percentage).
WITH bank_summary AS 
	(SELECT bank_id, COUNT(*) AS total_transactions, SUM(CASE WHEN final_status = 'SUCCESS' THEN 1 ELSE 0 END) AS successful_transactions
    FROM transactions
    GROUP BY bank_id)
SELECT b.bank_name, s.total_transactions, s.successful_transactions, ROUND(s.successful_transactions *100.0/NULLIF(s.total_transactions, 0), 2) AS transaction_success_rate_percentage
FROM bank_summary AS s
JOIN banks AS b
ON b.bank_id = s.bank_id
ORDER BY transaction_success_rate_percentage DESC;

-- Q24 Show payment attempts in order for each transaction, with a sequence number starting at 1 for each transaction. Display 50 rows.
SELECT transaction_id, attempt_no, attempt_time, result_status,
    ROW_NUMBER() OVER (PARTITION BY transaction_id
        ORDER BY attempt_no) AS attempt_order
FROM payment_attempts
ORDER BY transaction_id, attempt_order
LIMIT 50;

-- Q25 For each bank, rank transactions from highest to lowest amount and show the three highest-value transactions per bank.
WITH ranked_transactions AS (SELECT transaction_id, bank_id, amount_inr,
        ROW_NUMBER() OVER (PARTITION BY bank_id
            ORDER BY amount_inr DESC) AS bank_amount_rank
    FROM transactions)
SELECT b.bank_name, r.transaction_id, r.amount_inr, r.bank_amount_rank
FROM ranked_transactions AS r
JOIN banks AS b ON r.bank_id = b.bank_id
WHERE r.bank_amount_rank <= 3
ORDER BY b.bank_name, r.bank_amount_rank;