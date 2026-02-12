import { Link } from 'react-router-dom'

function List() {
  const hooks = [
    {
      name: 'useCallback',
      path: '/usecallback',
      description: '함수 메모이제이션을 통해 불필요한 렌더링을 방지합니다.',
    },
    {
      name: 'useRef',
      path: '/useref',
      description: 'DOM 요소에 접근하거나 렌더링 사이에 값을 유지합니다.',
    },
  ]

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 20px'
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        marginBottom: '10px',
        color: '#333'
      }}>
        React Hooks 예시
      </h1>
      <p style={{
        color: '#666',
        marginBottom: '40px',
        fontSize: '1.1rem'
      }}>
        각 Hook의 사용 예시를 확인해보세요
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {hooks.map((hook) => (
          <Link
            key={hook.path}
            to={hook.path}
            style={{
              textDecoration: 'none',
              border: '1px solid #e0e0e0',
              borderRadius: '12px',
              padding: '24px',
              backgroundColor: '#fff',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.borderColor = '#646cff'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = '#e0e0e0'
            }}
          >
            <h2 style={{
              fontSize: '1.5rem',
              marginBottom: '12px',
              color: '#646cff'
            }}>
              {hook.name}
            </h2>
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              margin: 0
            }}>
              {hook.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default List
