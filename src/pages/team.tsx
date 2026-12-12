import noImage from '../assets/noImage.png'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type Player = {
    id: string
    first_name: string
    last_name: string
    major: string
    year: string
    hometown: string
    years_with_team: string
    position: string
    leadership: string
    photo_url: string | null
    active: boolean
}

export default function Team() {
    const [players, setPlayers] = useState<Player[]>([])

    useEffect(() => {
        async function fetchPlayers() {
            const { data, error } = await supabase
                .from('players')
                .select('*')
                .eq('active', true)
                .order('last_name')

            if (error) {
                console.error('Error fetching players:', error)
                return
            }

            setPlayers(data)
        }

        fetchPlayers()
    }, [])

    return (
        <main>
            <h1>Meet the Team</h1>
            <div id="teamContainer">
                {players.map((player) => (
                    <article
                        className={`player${player.leadership === 'Member' ? ' playerWithoutLeadership' : ''}`}
                        key={player.id}
                    >
                        <div className="playerImage">
                            <img
                                src={player.photo_url || noImage}
                                alt={`${player.first_name} ${player.last_name}`}
                            />
                        </div>
                        <div className="playerInfo">
                            <div className="playerName">
                                {player.first_name} {player.last_name}
                            </div>
                            <div className="playerPosition">{player.position}</div>
                            {player.leadership !== 'Member' && (
                                <div className="playerLeadership">{player.leadership}</div>
                            )}
                            <div className="playerBio">
                                Home Town: {player.hometown}<br />
                                Grade: {player.year}<br />
                                Major: {player.major}<br />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    )
}