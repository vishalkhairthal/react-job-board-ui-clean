import React from 'react'
import Card from './components/card'


let App =()=> {

  const jobOpenings = [
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjDPd6QlpQZsdbIepxPXJJctO6-thbgLgt5ochGfLn0frwwzi_gkiMjG--jLU&s",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFbhuZQCu-n2BpjQXgZvn-xDiasjX6oXzyUFWluIjcdgMI_xNvvfQmdDWiKjk&s",
      companyName: "Microsoft",
      datePosted: "2 weeks ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$52/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToJi_z7ppiJ4LaCDs9_pebItMnq745qEzTpHarvr8W-wUcLl24f_gnFEbKtw&s",
      companyName: "Apple",
      datePosted: "1 week ago",
      post: "UI Engineer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYxT8A78hO8WkOZdpjli4gken5YeEPe6HwPp7CoK23eiGIxH1xcIpRQybITA&s",
      companyName: "Meta",
      datePosted: "3 days ago",
      post: "JavaScript Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$60/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqO6rC3gIalqziecUhyqb-vaMP8GrX_BZUg-dz-beNOcogATrM4YkLkzAIut8&s",
      companyName: "Amazon",
      datePosted: "10 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$58/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpNyJarTWwyq9Mgu1utaFeZTuuPbv9TvHds_svVeYbaF9k95_rrbCwsOTIf18&s",
      companyName: "Netflix",
      datePosted: "4 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY7JbTW-lOrjY5wNXRJByk9b-UtLDLKeiPOx5cWibSEw2fh_JgFWDFIPirKw&s",
      companyName: "NVIDIA",
      datePosted: "6 days ago",
      post: "Software Engineer Intern",
      tag1: "Internship",
      tag2: "Junior Level",
      pay: "$30/hr",
      location: "Delhi, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc2tUxwQ9s6gnQKSYZFJQ4mIaFtp9eWOsehdJQzn7MHlXMOmoqyq8SP6o8rVg&s",
      companyName: "Adobe",
      datePosted: "8 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4S6LsSBOkYxs6mOf_yswxQzFbINbmQxm-VHjGsSqwiMxbcKrB32uGYr1pOVs&s",
      companyName: "Uber",
      datePosted: "12 days ago",
      post: "React Native Developer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$65/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDPM_GXgVypdTn744_Ua5PajIAsBm4FVgo6DSi8tCLWndYQ7L-BLcX4UzLKw&s",
      companyName: "OpenAI",
      datePosted: "1 month ago",
      post: "AI Product Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "San Francisco, USA"
    }
  ];

  return (
    <div className='parent'>
    {jobOpenings.map(function(elem, idx){
      return <div key={idx}>
        <Card company={elem.companyName} logo={elem.brandLogo} date={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={ elem.pay} location={elem.location} />
      </div>
    })}
     
    </div>
  )
}
export default App