import { Link } from "react-router"
import { Button, Space } from 'antd'

const NavBar = () => {
    return (
            <nav>
      <Space wrap>
        <Link to="/">
          <Button type="text" className="nav-button">Home</Button>
        </Link>
        <Link to="/students">
          <Button type="text" className="nav-button">Students</Button>
        </Link>
        <Link to="/students/new">
          <Button type="primary">Add Student</Button>
        </Link>
      </Space>
    </nav>
        
    )
}

export default NavBar