const Header = (props) => {
  // console.log(props)
  return (
    <div>
        <h1>{props.course.name}</h1>
    </div>
  )
}


const Part = (props) => {
  // console.log(props)
  return (
    <div>
      <p>
        {props.part} {props.exercises}
      </p>
    </div>
  )
}

const Content = (props) => {
  console.log(props.course.parts)
  return (
    <div>
      {props.course.parts.map(part =>
        <Part  key={part.name} part={part.name} exercises={part.exercises} />
      )}

    </div>
  )
}

const Total = (props) => {
  let sum = 0
  for (const part of props.course.parts) {
    sum += part.exercises
  }

  return (
    <div>
      <p>Number of exercises {sum}</p>
    </div>
  )
}

const App = () => {
const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course={course} />
      <Content course={course}/>
      <Total course={course}/>
    </div>
  )
}

export default App