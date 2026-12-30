// Made-up inputs that show how the page behaves when the data is not tidy.

export const examples = {
  empty: () => ({ company: 'Brand New Traders LLP', filings: [] }),

  wrong: () => ({
    company: 'Muddled Records Limited',
    filings: [
      { id: 'W1', form: 'Incorporation', filed: '2019-06-10', directors: ['Asha Nair'] },
      { id: 'W2', form: 'Accounts', filed: '2020-10-20', financial_year: '2019-20', unit: 'lakhs', revenue: 50, profit: 2 },
      { id: 'W3', form: 'Accounts', filed: '2021-10-20', financial_year: '2020-21', unit: 'lakhs', revenue: 'sixty', profit: 3 },
      { id: 'W4', form: 'Accounts', filed: '2022-02-31', financial_year: '2021-22', unit: 'lakhs', revenue: 72, profit: -4 },
      { id: 'W5', form: 'Director left', filed: '2022-05-01', name: 'Someone Unknown' },
      { id: 'W6', form: 'Loan repaid', filed: 'last Tuesday', lender: 'Sample Bank', amount_inr: 500000 },
      null,
      { form: '<b>Not a form</b>', filed: '2023-01-05' },
    ],
  }),

  long: () => {
    const filings = [{ id: 'L1000', form: 'Incorporation', filed: '1984-04-01', capital_inr: 500000,
      directors: ['Lakshminarayanan Venkatasubramanian', 'Anasuya Krishnamoorthy Raghunathan', 'Mohammed Siddiqui', 'Prabhjot Kaur', 'Dev Shah'] }];
    let revenue = 12;
    for (let i = 0; i < 40; i += 1) {
      const y = 1984 + i;
      revenue *= 1.12 + 0.2 * Math.sin(i * 1.7);
      const fy = `${y}-${String((y + 1) % 100).padStart(2, '0')}`;
      filings.push({ id: `L${1001 + i * 2}`, form: 'Accounts', filed: `${y + 1}-10-15`, financial_year: fy, unit: 'lakhs',
        revenue: +revenue.toFixed(1), profit: +(revenue * 0.09 * Math.cos(i * 0.9)).toFixed(1) });
      filings.push({ id: `L${1002 + i * 2}`, form: 'Annual return', filed: `${y + 1}-11-20`, financial_year: fy, shareholders: 5 + i });
    }
    return { company: 'Shree Venkateswara Lakshminarayana Agricultural Implements Manufacturing and General Trading Corporation of South India Private Limited', filings };
  },
};
