import { describe, expect, it } from 'vitest'
import data from '../../../../public/ai-jobben/yrken.json'
import { matcharSok, sokStam, type AiData } from '../ai-exponering'

const yrken = (data as unknown as AiData).yrken
const traffar = (q: string) => yrken.filter((y) => matcharSok(y, q)).map((y) => y.n)

describe('sökningen i tabellen över AI-exponering', () => {
  it('hittar sjuksköterskor när läsaren skriver singular', () => {
    expect(traffar('sjuksköterska')).toContain('Grundutbildade sjuksköterskor')
    expect(traffar('Sjuksköterska barn')).toEqual(['Barnsjuksköterskor'])
  })

  it('hittar yrken på namn och på SSYK-kod', () => {
    expect(traffar('controller')).toContain('Controller')
    expect(traffar('2412')).toEqual(['Controller'])
    expect(traffar('lärare')).toContain('Grundskollärare')
    expect(traffar('elektriker').length).toBeGreaterThan(0)
  })

  it('kortar inte ord så att stammen blir kortare än fyra tecken', () => {
    expect(sokStam('läkare')).toBe('läkar')
    expect(sokStam('kock')).toBe('kock')
    expect(sokStam('ekonom')).toBe('ekonom')
  })

  it('tomt sökfält visar alla', () => {
    expect(traffar('  ').length).toBe(yrken.length)
  })
})
