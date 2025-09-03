import React,{useState,useEffect} from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
function Chart ({transactions}){
  const data = transactions.map((t, index) => ({
    name: t.category || `Item ${index + 1}`,
    amount: t.amount, date: t.date,isIssued: t.isIssued,
  }));

const[searchCategory, setSearchCategory]=useState("");
const[month,setMonth]=useState("")



  const filteredData = data.filter(item => {
    const d = new Date(item.date); // turn saved date string into a Date object

    // category text match (case-insensitive); if no search, allow all
    const matchCategory = searchCategory
      ? item.name.toLowerCase().includes(searchCategory.toLowerCase())
      : true;

    // month filter: if user set month, check it; JS months are 0..11, so +1
    const matchMonth = month ? (d.getMonth() + 1 === Number(month)) : true;
return matchCategory && matchMonth;

  });
  const datasonly = filteredData.filter(t => t.isIssued);



  return (
     <>
      <div>
        <div className="char-inboxFull">
          <h2>Analyze Transaction</h2>
       <input className="char-inbox"type="text" 
       placeholder="enter category to filter"
       value={searchCategory} 
       onChange={(e)=> setSearchCategory(e.target.value)}/>
       
       <input className="char-inbox"
        type="number"
        placeholder="Enter Month (1-12) to filter"
        value={month}
        onChange={(e) => setMonth(e.target.value)}          // updates month filter
      />
      </div>

    <div className="char-chartFull" style={{ display: "flex", justifyContent: "center", marginTop: "20px"}}>
      <BarChart
        width={500}
        height={300}
        data={datasonly}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="amount" fill="#4dc4e2ff" />
      </BarChart>
    </div>

    </div>
    </>
  );
}



export default Chart