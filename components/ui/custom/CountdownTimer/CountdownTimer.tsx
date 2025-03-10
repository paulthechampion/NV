import { now } from 'lodash'
import React, { useEffect, useState } from 'react'
import { View, Text } from 'react-native'

interface CountdownTimerProps {
  initialTime: number // Time in seconds
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ initialTime }) => {
  const [timeLeft, setTimeLeft] = useState(initialTime)

  useEffect(() => {
    if (timeLeft <= 0) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0))
    }, 1000)

    return () => clearInterval(interval)
  }, [timeLeft])

  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / (60 * 60 * 24))
    const hours = Math.floor((seconds % (60 * 60 * 24)) / (60 * 60))
    const minutes = Math.floor((seconds % (60 * 60)) / 60)
    const secs = seconds % 60

    return `${days}D ${hours}H ${minutes}M ${secs.toString().padStart(2, '0')}S`
  }

  return (
    <View>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        {formatTime(timeLeft)}
      </Text>
    </View>
  )
}

export default CountdownTimer
