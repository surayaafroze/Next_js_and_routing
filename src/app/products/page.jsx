import Link from "next/link";


const Products =async () => {
    const res= await fetch('https://jsonplaceholder.typicode.com/users');
    const users =await res.json();
  
 
  return (
    <div className="grid grid-cols-3 gap-3 p-20">
      {users.map(user=> <div key={user.id} >
        <div className="card bg-primary text-primary-content w-96 ">
  <div className="card-body">
    <h2 className="card-title">{user.name}</h2>
    <p>{user.username}</p>
    <div className="card-actions justify-end">
     <Link href={`/products/${user.id}`}>
      <button className="btn">Buy Now</button>
     </Link>
    </div>
  </div>
</div>
      </div>)}
    </div>
  );
};

export default Products;