import { NavLink } from 'react-router-dom'
import ResponsiveAppBar from './ResponsiveAppBar'


export default function Header({ theme, onToggleTheme }) {
    return (
        <header >

            <ResponsiveAppBar onToggleTheme={onToggleTheme} theme={theme} />

        </header>
    )
}