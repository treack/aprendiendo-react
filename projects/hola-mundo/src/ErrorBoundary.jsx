import { Component } from 'react'
import PropTypes from 'prop-types'

export class ErrorBoundary extends Component {
    state = { error: null }

    static getDerivedStateFromError(error) {
        return { error }
    }

    componentDidCatch(error, info) {
        console.error('Error no controlado en la interfaz:', error, info.componentStack)
    }

    render() {
        const { error } = this.state

        if (error) {
            return (
                <section className='App'>
                    <p role='alert'>Algo ha fallado: {error.message}</p>
                    <button onClick={() => this.setState({ error: null })}>
                        Reintentar
                    </button>
                </section>
            )
        }

        return this.props.children
    }
}

ErrorBoundary.propTypes = {
    children: PropTypes.node
}
