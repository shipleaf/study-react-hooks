import React, { useCallback, useState } from "react";

const Child = React.memo(({ onClick }: { onClick: () => void }) => {
  console.log("자식 렌더링");
  return <button onClick={onClick}>클릭</button>;
});

function UseCallback() {
  const [count, setCount] = useState(0);

  // useCallback 사용 시 
  // const handleClick = useCallback(() => {
  //   console.log("버튼 클릭");
  // }, []);

  const handleClick = () => {
    console.log("버튼 클릭 count = ", count);
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>카운트 증가</button>
      <Child onClick={handleClick} />
    </div>
  )
}

export default UseCallback