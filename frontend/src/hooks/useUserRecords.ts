'use client'

import { useState, useEffect } from 'react'
import { Connection, PublicKey } from '@solana/web3.js'
import { fetchAllLearningRecords, type LearningRecordAccount } from '@/lib/'
import { RPC_ENDPOINT } from '@/lib/'

interface UseUserRecordsResult {
  records: LearningRecordAccount[]
  isLoading: boolean
  getRecordForSkill: (skillCategory: string) => LearningRecordAccount | undefined
}

export function useUserRecords(walletAddress: string | null): UseUserRecordsResult {
  const [records, setRecords] = useState<LearningRecordAccount[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!walletAddress) {
      setRecords([])
      return
    }

    let cancelled = false
    setIsLoading(true)

    const connection = new Connection(RPC_ENDPOINT, 'confirmed')

    fetchAllLearningRecords(connection, new PublicKey(walletAddress))
      .then((results) => {
        if (!cancelled) setRecords(results.map((r) => r.account))
      })
      .catch(() => {
        if (!cancelled) setRecords([])
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => { cancelled = true }
  }, [walletAddress])

  const getRecordForSkill = (skillCategory: string) =>
    records.find((r) => r.skill.toLowerCase() === skillCategory.toLowerCase())

  return { records, isLoading, getRecordForSkill }
}