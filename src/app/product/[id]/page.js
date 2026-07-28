//url의 동적 파라미터(id)를 params로 받아 옵니다
export default async function Page({ params }) {
 //parans객체에서 id값을 추출
 //예 /product/10 -> id는 10
  const { id } = await params;
  return (
    <div>
      <h1>Product ID : {id}</h1>
    </div>
  )
}