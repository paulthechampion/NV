import { S } from '@expo/html-elements'
import { useEffect, useState } from 'react'
import Bids from '../services/bids'

const useBids = ({ postId }: { postId: number }) => {
  const [bids, setBids] = useState<BidItem[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    Bids.getBids(postId)
      .then((data) => {
        setBids(bids)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return {
    bids,
    loading,
  }
}

export default useBids
