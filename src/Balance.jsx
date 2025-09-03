function Balance ({balance,income, expense }){
    return(
         <div className="balance-all">
            <h2>Balance Overview</h2>
            <div className="balance">
            <h3 className="h31"> YOUR BALANCE :₹{balance} </h3>
            <h3 className="h32"> TOTAL INCOME :₹{income}</h3>
            <h3 className="h33"> TOTAL EXPENSE :₹{expense}</h3>
              </div>
         </div>
    )
}
export default Balance