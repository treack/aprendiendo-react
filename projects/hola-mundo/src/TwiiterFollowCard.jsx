import {useState} from 'react'
import PropTypes from 'prop-types'

export function TwiiterFollowCard({ children, userName, initialIsFollowing }) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing)
    const [avatarFailed, setAvatarFailed] = useState(false)

    const text  = isFollowing ? 'Siguiendo' : 'Seguir'
    const buttonclassName = isFollowing 
    ? 'tw-followCard-button is-following'
    : 'tw-followCard-button'

    const handleclick = () => {
        setIsFollowing(!isFollowing)
    }

    const handleAvatarError = (event) => {
        console.error(`No se ha podido cargar el avatar de @${userName}:`, event.target.src)
        setAvatarFailed(true)
    }
    
    return (
        <article className="tw-followCard">
            <header className='tw-followCard-header'>
                {
                    avatarFailed
                        ? <span className='tw-followCard-avatar' role='img' aria-label={`Avatar de @${userName} no disponible`}>?</span>
                        : <img
                            className='tw-followCard-avatar'
                            alt="El avatar"
                            src={'https://unavatar.io/' + userName}
                            onError={handleAvatarError} />
                }
                <div className='tw-followCard-info'>
                    {children}
                    <span className='tw-followCard-infoUserName'>@{userName}</span>
                </div>
            </header>

            <aside>
                <button className={buttonclassName} onClick={handleclick}>
                <span className='tw-followCard-text'>{text}</span>
                <span className='tw-followCard-stopFollow'>Dejar de seguir</span>
                </button>
            </aside>
        </article>
    
    )
}

TwiiterFollowCard.propTypes = {
    children: PropTypes.node,
    userName: PropTypes.string.isRequired,
    initialIsFollowing: PropTypes.bool
}