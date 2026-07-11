import { useEffect, useState } from "react";


const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/woods`;


const HomeDetail = () => {


  const [woods, setWoods] = useState([]);

  const [loading, setLoading] = useState(true);



  const fetchWoods = async () => {

    try {

      const response = await fetch(API_URL);


      if(!response.ok){

        throw new Error(
          "Failed to fetch woods"
        );

      }


      const data = await response.json();


      setWoods(data);


    } catch(error) {

      console.log(error);


    } finally {

      setLoading(false);

    }

  };



  useEffect(()=>{

    fetchWoods();

  },[]);

  return (
    <>

      <section
        style={{
          background:
            "linear-gradient(to right, #2196f3, #2196f3)",
          color: "white",
          textAlign: "center",
          padding: "70px 20px",
        }}
      >

        <h1
          style={{
            fontSize: "3rem"
          }}
        >
          Welcome to Mywoods
        </h1>


        <p
          style={{
            fontSize:"1.2rem",
            maxWidth:"700px",
            margin:"20px auto",
          }}
        >
          Explore the world's finest woods. Learn about their
          beauty, durability, and why craftsmen love working
          with them.
        </p>


      </section>




      <section
        style={{
          display:"grid",
          gridTemplateColumns:
          "repeat(auto-fit, minmax(280px, 1fr))",

          gap:"30px",

          padding:"50px",

          background:"#f8f8f8",
        }}
      >



        {
          loading ?

          (

            <h2>
              Loading woods...
            </h2>

          )


          :


          woods.length === 0 ?

          (

            <h2>
              No woods available
            </h2>

          )


          :


          woods.map((wood,index)=>(


            <div

              key={wood._id || index}

              style={{

                background:"#fff",

                borderRadius:"15px",

                overflow:"hidden",

                boxShadow:
                "0 8px 20px rgba(0,0,0,0.15)",

                transition:"0.3s",

              }}

            >



              <img

                src={
                  wood.image
                  ?
                  `${BASE_URL}${wood.image}`
                  :
                  "https://via.placeholder.com/400"
                }

                alt={wood.name}

                style={{

                  width:"100%",

                  height:"220px",

                  objectFit:"cover",

                }}

              />



              <div
                style={{
                  padding:"20px",
                }}
              >

                <h2
                  style={{
                    color:"#2196f3",
                  }}
                >
                  {wood.name}
                </h2>



                <p
                  style={{
                    color:"#555",
                    lineHeight:"1.6",
                  }}
                >
                  {wood.description}
                </p>


              </div>



            </div>


          ))


        }



            </section>

    </>

  );

};
export default HomeDetail;