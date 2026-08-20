import { NavLink } from "react-router";
import Text from "../components/text";

export default function Footer() {
    return (
        <footer className="mb-1">
            <nav className="flex items-center justify-center gap-6">
                <NavLink to="/"> 
                    <Text className="text-white">
                        Tarefas
                    </Text>
                </NavLink>
                <NavLink to="/componentes">
                    <Text className="text-white">
                        Componentes
                    </Text>
                </NavLink>
            </nav>
        </footer>
    )
}