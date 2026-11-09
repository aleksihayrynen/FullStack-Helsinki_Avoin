const Header = ({ title }) => {
  return (
    <div>
      <h1>{title}</h1>
    </div>
  )
}

const Content = ({ course }) => {
  return (
    <div>
      {course.parts.map(part =>
        <Part key={part.id} part={part.name} exercises={part.exercises} />
      )}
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

const Course = ({ course }) => {
  // console.log(course)
  return (
    <div>
      <Header title={course.name} ></Header>
      <Content course={course}></Content>
      <Total course={course}></Total>
    </div>
  )
}

const Total = ({ course }) => {
  let sum = 0
  for (const part of course.parts) {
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
    id: 1,
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10,
        id: 1
      },
      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2
      },
      {
        name: 'State of a component',
        exercises: 14,
        id: 3
      },
      {
        name: 'Testi',
        exercises: 100,
        id: 4
      }
    ]
  }

  return <Course course={course} />
}

export default App