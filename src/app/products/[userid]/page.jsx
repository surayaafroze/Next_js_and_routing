
const UserDetails =async ({params}) => {
  const{userid}= await(params)
  const res =await fetch(`https://jsonplaceholder.typicode.com/users/${userid}`)

  const user=await res.json();
  return (
    <div>

      <h1> this is a userdetailas page </h1>
      <h2 className="text-4xl">{user.name}</h2>
      <h2>{user.email}</h2>
      
    </div>
  );
};

export default UserDetails;