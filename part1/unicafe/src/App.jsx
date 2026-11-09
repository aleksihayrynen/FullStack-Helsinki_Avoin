import { useState } from 'react'

const Feedback = ({ handleGood, handleNeutral, handleBad }) => {
    return (
        <div>
            <h1>Give Feedback</h1>
            <Button onClick={handleGood} text="good" />
            <Button onClick={handleNeutral} text="neutral" />
            <Button onClick={handleBad} text="bad" />
        </div>
    )
}

const StatisticLine = ({ text, value }) => (
    <div>
        <p>{text} {value}</p>
    </div>
)


const Statistics = ({ good, neutral, bad }) => {
    const total = good + neutral + bad
    let average = 0
    let positive_rate = 0

    if (total !== 0) {
        average = (good - bad) / total
        positive_rate = (good / total) * 100 // 100 for %

        return (
            <div>
                <h1>Statistics</h1>
                <StatisticLine text="good" value={good} />
                <StatisticLine text="neutral" value={neutral} />
                <StatisticLine text="bad" value={bad} />
                <StatisticLine text="total" value={total} />
                <StatisticLine text="average" value={average} />
                <StatisticLine text="positive" value={positive_rate + '%'} />
            </div>
        )
    }
    else {
        return (
            <div>
                <h1>Statistics</h1>
                <p> No feedback given</p>
            </div>
        )
    }


}

const Button = ({ onClick, text }) => <button onClick={onClick} >{text}</button>


const App = () => {
    // tallenna napit omaan tilaansa
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)

    const handleGood = () => setGood(good + 1)
    const handleNeutral = () => setNeutral(neutral + 1)
    const handleBad = () => setBad(bad + 1)



    return (
        <div>
            <Feedback handleGood={handleGood} handleNeutral={handleNeutral} handleBad={handleBad} />
            <Statistics good={good} neutral={neutral} bad={bad} />

        </div>
    )
}

export default App