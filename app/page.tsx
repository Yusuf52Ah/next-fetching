async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")

  return res.json()
}

export default async function Page() {
  const posts = await getPosts()

  return (
    <div>
      <h1>Static Fetch</h1>
      {posts.slice(0, 5).map((post: any) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  )
}

