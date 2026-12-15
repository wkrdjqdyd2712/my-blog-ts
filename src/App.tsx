import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'

function App() {
  // 자바스크립트 영역
  //const post: string = '수원 우동 맛집'
  const [titles, setTitles] = useState<string[]>([
    '남자 코트 추천',
    '수원 우동 맛집',
    '자바 독학',
  ])

  const [createDates, setCreateDates] = useState<string[]>([
    '2026-04-01',
    '2026-04-05',
    '2026-04-09',
  ])

  // 좋아요 숫자를 관리하는 변수(스테이트)
  const [likes, setLikes] = useState(0)
  const [like2, setLike2] = useState(0)

  function updateLike() {
    setLike2(like2 + 1)
  }

  function changeTitle() {
    const newTitles = [...titles]
    newTitles[0] = '여자 코트 추천'
    setTitles(newTitles)
  }

  return (
    <div className="min-h-screen">
      <header className="flex h-14 items-center justify-center bg-black text-white">
        React + Vite + TS로 만드는 블로그
      </header>
      <div className="flex gap-2 p-4">
        <Button onClick={changeTitle}>제목 변경</Button>
      </div>

      {/* 숫자는 1 이 기본적으로 4px 기본 16px*/}
      <div className="border-b px-5 py-3">
        <h4 className="text-lg font-bold">
          {titles[0]}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              // state 값을 변경하려면 setState 호출
              setLikes(likes + 1)
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
          {likes}
        </h4>
        <p className="text-sm text-gray-500">{createDates[0]}</p>
      </div>
      <div className="border-b px-5 py-3">
        <h4 className="text-lg font-bold">
          {titles[1]}
          <Button variant="ghost" size="icon" onClick={updateLike}>
            <Heart className="h-4 w-4" />
          </Button>
          {like2}
        </h4>
        <p className="text-sm text-gray-500">{createDates[1]}</p>
      </div>
      <div className="border-b px-5 py-3">
        <h4 className="text-lg font-bold">{titles[2]}</h4>
        <p className="text-sm text-gray-500">{createDates[2]}</p>
      </div>
    </div>
  )
}

export default App
