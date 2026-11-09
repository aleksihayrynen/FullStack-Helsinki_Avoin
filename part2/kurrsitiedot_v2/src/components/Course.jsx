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
    console.log(course)
    return (
        <div>
            <Header title={course.name} ></Header>
            <Content course={course}></Content>
            <Total course={course}></Total>
        </div>
    )
}

const Total = ({ course }) => {

    // console.log(course.parts[0].exercises)
    let startingValue = 0

    const sumWithInitial = course.parts.reduce((accumulator, currentValue) => {  //accumalator = sum, currentValue is the sum of the part
        // console.log('accumalator:', accumulator, 'currentvalue:', currentValue)
        return accumulator + currentValue.exercises
    }, startingValue)




    return (
        <div>
            <p>Number of exercises {sumWithInitial}</p>
        </div>
    )
}


export default Course