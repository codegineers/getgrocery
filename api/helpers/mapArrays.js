export default function(obj, array) {
  array.map(one=>{
    obj.edges.push({
      node: {
        id: one.id,
        name: one.name,
        image: one.image ? one.image : null
      }
    })
  })
  return array
}
