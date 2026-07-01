import ContentList from "../components/ContentList"


const muvieData =[{
    id: 1,
    title: "Spiderman",
    author: "marvel",
    director: "Stan Lee",
    rating: 9.0
},
{
    id: 2,
    title: "Spiderman 2",
    author: "marvel",
    director: "Stan Lee",
    rating: 8.0
},
{
    id: 3,
    title: "Spiderman 3",
    author: "marvel",
    director: "Stan Lee",
    rating: 7.5
},
{
    id: 4,
    title: "Spiderman 4",
    author: "marvel",
    director: "Stan Lee",
    rating: 6.5
},
]



export default function Dashboard() {
  return (
<>
<section className="grid grid-cols-1 md:grid-cols-3 gap-3">
    {muvieData.length === 0 ? "ამჟამად სია ცარიელია" : <ContentList movies={muvieData} />}



</section>

</>  )
}
