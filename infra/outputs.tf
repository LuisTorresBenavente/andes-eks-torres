output "vpc_id" {
  description = "ID of the VPC hosting the EKS cluster."
  value       = module.vpc.vpc_id
}

output "private_subnets" {
  description = "Private subnet IDs for the EKS cluster and nodes."
  value       = module.vpc.private_subnets
}

output "public_subnets" {
  description = "Public subnet IDs for internet-facing load balancers."
  value       = module.vpc.public_subnets
}

output "cluster_name" {
  description = "Name of the EKS cluster."
  value       = module.eks.cluster_name
}

output "cluster_endpoint" {
  description = "API endpoint for the EKS cluster."
  value       = module.eks.cluster_endpoint
}

output "ecr_api_repository_url" {
  description = "Private ECR repository URL for the API image."
  value       = aws_ecr_repository.api.repository_url
}

output "ecr_frontend_repository_url" {
  description = "Private ECR repository URL for the frontend image."
  value       = aws_ecr_repository.frontend.repository_url
}

output "configure_kubectl" {
  description = "Command to configure kubectl for the EKS cluster."
  value       = "aws eks update-kubeconfig --region us-east-2 --name andes-eks-torres"
}
