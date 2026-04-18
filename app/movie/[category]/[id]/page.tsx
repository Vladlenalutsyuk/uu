import MovieDetailsPage from '@/src/page/MovieDetailsPage'

type Props = {
  params: Promise<{
    category: string
    id: string
  }>
}

export default async function Page({ params }: Props) {
  const resolvedParams = await params

  return <MovieDetailsPage params={resolvedParams} />
}