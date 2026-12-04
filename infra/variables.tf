variable "region" {
  description = "AWS region where Andes Market infrastructure is deployed."
  type        = string
  default     = "us-east-2"
}

variable "project_name" {
  description = "Project name used to name AWS resources."
  type        = string
  default     = "andes-market"
}

variable "cluster_name" {
  description = "Name of the Amazon EKS cluster."
  type        = string
  default     = "andes-eks-torres"
}

variable "vpc_cidr" {
  description = "IPv4 CIDR block assigned to the VPC."
  type        = string
  default     = "10.0.0.0/16"
}

variable "node_instance_type" {
  description = "EC2 instance type for the EKS managed node group."
  type        = string
  default     = "t3.small"
}
