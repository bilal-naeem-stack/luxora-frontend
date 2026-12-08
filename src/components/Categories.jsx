import menimg from '../assets/Men.png'
import womenimg from '../assets/Women.png'
import kidimg from '../assets/Kids.png'
function Categories(){
  const categories=[
    {
      id:1,
      title:"Men",
      image:menimg,
      description:"Tailored suits, shirts & essentails"
    },
      {
      id:2,
      title:"Women",
          image:womenimg,
      description:"Luxury dresses, abayas & evening wear"
    },
      {
      id:3,
      title:"Kids",
          image:kidimg,
      description:"Comfort & style for young trendsetters"
    }
  ]
return(
  <>
  <section className="categories-section">
    <h2 className="section-title">
      SHOP BY CATEGORY
      </h2>
      <div className="category-grid">
  {categories.map((cat) => (
    <div className="category-card" key={cat.id}>
      <img src={cat.image} alt={cat.title} className="category-img" />
      <h3>{cat.title}</h3>
      <p>{cat.description}</p>
    </div>
  ))}
</div>
  </section>
  </>
)
}
export default Categories;