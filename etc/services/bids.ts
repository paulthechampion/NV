import { supabase } from './supabase'

const bid = async (postId: number, userId: number, price: number) => {
  let { data, error } = await supabase.rpc('bid', {
    p_post_id: postId,
    p_user_id: userId,
    p_value: price,
  })
  if (error) {
    console.log('Error sending bid: ', error)
  }

  return data
}

const fetchAllBids = async (postId: number) => {
  let { data, error } = await supabase
    .from('bids')
    .select(
      `
      *,
      users: user_id (
        id,
        name,
        avatar
      )
      `,
    )
    .eq('post_id', postId)
    .order('price', { ascending: true })

  if (error) {
    console.log('Error fetching bids: ', error)
  }

  return data ?? []
}

const Bids = {
  getBids: fetchAllBids,
  bid,
}

export default Bids
