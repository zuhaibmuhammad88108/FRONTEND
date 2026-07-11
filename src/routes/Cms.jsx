import { useEffect, useState } from "react";
import "../global.css";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/woods`;

const tokens = {
  bg: "#EEF1EF",
  card: "#FFFFFF",
  border: "#E3E7E4",
  text: "#161A18",
  textMuted: "#667069",
  accent: "#0F6E63",
  accentHover: "#0B564D",
  accentSoft: "#E7F1EF",
  success: "#1F8A5F",
  danger: "#B3261E",
  headerRow: "#F7F9F7",
};


const CMS = () => {

  const [woods,setWoods] = useState([]);

  const [loading,setLoading] = useState(true);

  const [error,setError] = useState("");

  const [editingId,setEditingId] = useState(null);


  const [formData,setFormData] = useState({

    name:"",
    type:"",
    origin:"",
    color:"",
    density:"",
    pricePerUnit:"",
    description:"",
    available:true,
    image:null,

  });



  // ==========================
  // GET ALL WOODS
  // ==========================

  const fetchWoods = async()=>{

    try{

      setLoading(true);


      const res = await fetch(API_URL);


      if(!res.ok){
        throw new Error("Failed to fetch");
      }


      const data = await res.json();


      setWoods(data);

      setError("");

    }
    catch(error){

      console.log(error);

      setError(
        "Unable to connect to backend"
      );

    }
    finally{

      setLoading(false);

    }

  };



  useEffect(()=>{

    fetchWoods();

  },[]);




  // ==========================
  // INPUT CHANGE
  // ==========================

  const handleChange=(e)=>{

    const {
      name,
      value,
      type,
      checked
    } = e.target;


    setFormData({

      ...formData,

      [name]:
      type==="checkbox"
      ? checked
      : value,

    });

  };



  // ==========================
  // IMAGE CHANGE
  // ==========================

  const handleImageChange=(e)=>{

    setFormData({

      ...formData,

      image:e.target.files[0],

    });

  };



  // ==========================
  // CLEAR FORM
  // ==========================

  const clearForm=()=>{


    setFormData({

      name:"",
      type:"",
      origin:"",
      color:"",
      density:"",
      pricePerUnit:"",
      description:"",
      available:true,
      image:null,

    });


    setEditingId(null);

  };

  // ==========================
  // ADD / UPDATE PRODUCT
  // ==========================

  const handleSubmit = async(e)=>{

    e.preventDefault();


    try{


      const method = editingId
      ? "PUT"
      : "POST";



      const url = editingId
      ? `${API_URL}/${editingId}`
      : API_URL;



      const data = new FormData();



      data.append(
        "name",
        formData.name
      );


      data.append(
        "type",
        formData.type
      );


      data.append(
        "origin",
        formData.origin
      );


      data.append(
        "color",
        formData.color
      );


      data.append(
        "density",
        Number(formData.density)
      );


      data.append(
        "pricePerUnit",
        Number(formData.pricePerUnit)
      );


      data.append(
        "description",
        formData.description
      );


      data.append(
        "available",
        formData.available
      );



      if(formData.image){

        data.append(
          "image",
          formData.image
        );

      }



      const response = await fetch(
        url,
        {
          method,
          body:data,
        }
      );



      if(!response.ok){

        throw new Error(
          "Operation failed"
        );

      }



      clearForm();

      fetchWoods();



    }
    catch(error){

      console.log(error);

      alert(
        "Operation failed"
      );

    }


  };





  // ==========================
  // EDIT PRODUCT
  // ==========================

  const handleEdit=(wood)=>{


    setEditingId(
      wood._id
    );


    setFormData({

      name:wood.name,

      type:wood.type,

      origin:wood.origin,

      color:wood.color,

      density:wood.density,

      pricePerUnit:wood.pricePerUnit,

      description:wood.description,

      available:wood.available,

      image:null,

    });


    window.scrollTo({
      top:0,
      behavior:"smooth"
    });


  };






  // ==========================
  // DELETE PRODUCT
  // ==========================

  const handleDelete=async(id)=>{


    const confirmDelete =
    window.confirm(
      "Delete this product?"
    );


    if(!confirmDelete)
      return;



    try{


      await fetch(
        `${API_URL}/${id}`,
        {
          method:"DELETE",
        }
      );



      fetchWoods();


    }
    catch(error){

      console.log(error);

    }


  };



  return (

    <section
      style={{
        minHeight:"100vh",
        background:tokens.bg,
        padding:"40px",
        fontFamily:"Inter, sans-serif",
      }}
    >


      <style>{`

      .cms-card{
        max-width:1200px;
        margin:auto;
        background:white;
        border-radius:16px;
        padding:30px;
        box-shadow:0 8px 30px rgba(0,0,0,.08);
      }


      .cms-title{
        font-size:30px;
        font-weight:700;
        color:${tokens.text};
      }


      .cms-subtitle{
        color:${tokens.textMuted};
        margin-bottom:25px;
      }


      .cms-grid{

        display:grid;

        grid-template-columns:
        repeat(2,1fr);

        gap:16px;

        margin-bottom:20px;

      }



      .cms-grid input,
      .cms-grid textarea{

        width:100%;

        padding:12px;

        border:1px solid ${tokens.border};

        border-radius:8px;

        box-sizing:border-box;

      }



      textarea{

        min-height:100px;

        resize:vertical;

      }



      .btn{

        padding:10px 18px;

        border:none;

        border-radius:8px;

        cursor:pointer;

        font-weight:600;

      }


      .primary{

        background:${tokens.accent};

        color:white;

      }


      .primary:hover{

        background:${tokens.accentHover};

      }


      .cancel{

        background:#eee;

        margin-left:10px;

      }



      `}</style>




      <div className="cms-card">


        <h1 className="cms-title">
          Meri Wood CMS
        </h1>


        <p className="cms-subtitle">
          MongoDB Connected • {woods.length} Products
        </p>



        {
          error &&
          <p style={{color:"red"}}>
            {error}
          </p>
        }




        <form onSubmit={handleSubmit}>


          <div className="cms-grid">


            <input

              name="name"

              placeholder="Wood Name"

              value={formData.name}

              onChange={handleChange}

              required

            />



            <input

              name="type"

              placeholder="Wood Type"

              value={formData.type}

              onChange={handleChange}

              required

            />



            <input

              name="origin"

              placeholder="Origin"

              value={formData.origin}

              onChange={handleChange}

              required

            />



            <input

              name="color"

              placeholder="Color"

              value={formData.color}

              onChange={handleChange}

              required

            />



            <input

              type="number"

              name="density"

              placeholder="Density"

              value={formData.density}

              onChange={handleChange}

              required

            />



            <input

              type="number"

              name="pricePerUnit"

              placeholder="Price Per Unit"

              value={formData.pricePerUnit}

              onChange={handleChange}

              required

            />



          </div>




          <textarea

            name="description"

            placeholder="Description"

            value={formData.description}

            onChange={handleChange}

            required

          />






          <div style={{
            marginTop:20
          }}>


            <label>
              Upload Image
            </label>


            <br/>


            <input

              type="file"

              accept="image/*"

              onChange={handleImageChange}

            />


          </div>






          <div style={{
            marginTop:20
          }}>


            <label>


              <input

                type="checkbox"

                name="available"

                checked={formData.available}

                onChange={handleChange}

              />


              {" "}Available


            </label>


          </div>






          <button

            className="btn primary"

            type="submit"

            style={{
              marginTop:20
            }}

          >

            {
              editingId
              ?
              "Update Product"
              :
              "Add Product"
            }


          </button>





          {
            editingId &&


            <button

              type="button"

              className="btn cancel"

              onClick={clearForm}

            >

              Cancel

            </button>

          }





        </form>


        {
          loading ?

          (

            <h3
              style={{
                textAlign:"center",
                marginTop:"40px",
              }}
            >
              Loading Products...
            </h3>

          )

          :

          (

          <table
            style={{
              width:"100%",
              marginTop:"35px",
              borderCollapse:"collapse",
            }}
          >


            <thead>

              <tr>

                <th>Name</th>

                <th>Type</th>

                <th>Origin</th>

                <th>Color</th>

                <th>Density</th>

                <th>Price</th>

                <th>Status</th>

                <th>Actions</th>


              </tr>

            </thead>



            <tbody>


            {

              woods.length === 0

              ?

              (

                <tr>

                  <td
                    colSpan="8"
                    style={{
                      textAlign:"center",
                      padding:"30px",
                    }}
                  >

                    No Products Found

                  </td>

                </tr>

              )


              :


              woods.map((wood)=>(


                <tr key={wood._id}>


                  <td>
                    {wood.name}
                  </td>


                  <td>
                    {wood.type}
                  </td>


                  <td>
                    {wood.origin}
                  </td>


                  <td>
                    {wood.color}
                  </td>


                  <td>
                    {wood.density}
                  </td>


                  <td>
                    ₹ {wood.pricePerUnit}
                  </td>



                  <td>

                    <span

                      style={{

                        background:
                        wood.available
                        ?
                        tokens.success
                        :
                        tokens.danger,

                        color:"white",

                        padding:"6px 12px",

                        borderRadius:"20px",

                        fontSize:"12px",

                      }}

                    >

                    {
                      wood.available
                      ?
                      "Available"
                      :
                      "Unavailable"
                    }


                    </span>


                  </td>





                  <td>


                    <button

                      className="btn"

                      style={{
                        background:"#3498db",
                        color:"white",
                        marginRight:"10px",
                      }}

                      onClick={()=>
                        handleEdit(wood)
                      }

                    >

                      Edit

                    </button>





                    <button

                      className="btn"

                      style={{
                        background:"#e74c3c",
                        color:"white",
                      }}

                      onClick={()=>
                        handleDelete(
                          wood._id
                        )
                      }

                    >

                      Delete

                    </button>



                  </td>



                </tr>



              ))

            }


            </tbody>


          </table>


          )

        }



      </div>


    </section>


  );


};


export default CMS;